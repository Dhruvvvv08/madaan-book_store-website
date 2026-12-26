import { MapPin, Phone } from "lucide-react";
import { directionsUrl, phoneDisplay, phoneUrl } from "@/data/business";

export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-sm text-white">
      <div className="container-page flex min-h-10 items-center justify-between gap-4 py-2">
        <p className="flex items-center gap-2 whitespace-nowrap">
          <MapPin className="size-4 shrink-0 text-sun" aria-hidden="true" />
          <span>
            <span className="hidden sm:inline">Visit us at </span>
            Shiv Market
            <span className="hidden min-[375px]:inline">, Bhogal</span>
            <span className="hidden md:inline"> for books and stationery</span>
          </span>
        </p>
        <div className="flex shrink-0 items-center gap-6">
          {phoneUrl && (
            <a
              href={phoneUrl}
              className="flex items-center gap-2 py-0.5 font-semibold underline-offset-4 hover:underline"
            >
              <Phone className="size-4 text-sun" aria-hidden="true" />
              <span className="sr-only">Call </span>
              {phoneDisplay}
            </a>
          )}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden font-semibold text-sun underline-offset-4 hover:underline sm:inline"
          >
            Get directions
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
