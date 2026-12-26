import { Navigation } from "lucide-react";
import { business, directionsUrl, mapEmbedUrl } from "@/data/business";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

export function Address({ className = "" }) {
  const { address } = business;
  return (
    <address className={`not-italic ${className}`}>
      <strong className="font-semibold">{business.name}</strong>
      <br />
      {address.street}
      <br />
      {address.locality}, {address.region} {address.postalCode}
      <br />
      {address.country}
    </address>
  );
}

export default function LocationSection({ title = "Find us in Shiv Market, Bhogal" }) {
  return (
    <section id="location" className="py-20 lg:py-28">
      <div className="container-page grid items-stretch gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading title={title}>
            We&rsquo;re on Masjid Road in the Bhogal side of Jangpura.
            Jangpura station on the Delhi Metro&rsquo;s Violet Line
            serves the area.
          </SectionHeading>
          <Address className="mt-6 border-l-2 border-sun pl-5 text-lg text-ink" />
          <Button href={directionsUrl} icon={Navigation} className="mt-8">
            Get Directions
          </Button>
        </div>

        <iframe
          src={mapEmbedUrl}
          title={`Map of the area around ${business.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-96 w-full rounded-2xl border border-rule bg-mist lg:h-full lg:min-h-112"
        />
      </div>
    </section>
  );
}
