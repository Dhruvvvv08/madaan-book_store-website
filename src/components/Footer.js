import Link from "next/link";
import { business, directionsUrl, phoneDisplay, phoneUrl } from "@/data/business";
import { navigation } from "@/data/navigation";
import Logo from "./Logo";
import { Address } from "./LocationSection";

const groups = [
  { title: "Shop", links: navigation.slice(1, 5) },
  { title: "Store", links: [navigation[0], ...navigation.slice(5)] },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.6fr] lg:py-16">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-[34ch] text-base">
            Books, school stationery, office supplies and art materials in
            Jangpura, New Delhi.
          </p>
        </div>

        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={`Footer: ${title}`}>
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <ul className="mt-3 text-base">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-lg font-semibold text-white">Visit</h2>
          <Address className="mt-4 text-base" />
          {phoneUrl && (
            <p className="mt-3">
              <a href={phoneUrl} className="text-white underline-offset-4 hover:underline">
                {phoneDisplay}
              </a>
            </p>
          )}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block py-1 font-semibold text-sun underline-offset-4 hover:underline"
          >
            Get directions
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-6 text-sm">
          © {business.name}. Product photographs are illustrative and do not
          show the shop or its exact stock.
        </p>
      </div>
    </footer>
  );
}
