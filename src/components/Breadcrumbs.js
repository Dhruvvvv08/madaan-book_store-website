import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";

/** `items` excludes Home, which is always added first. */
export default function Breadcrumbs({ items }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-base">
          {trail.map(({ label, href }, index) =>
            index === trail.length - 1 ? (
              <li key={href} aria-current="page" className="font-medium text-ink">
                {label}
              </li>
            ) : (
              <li key={href} className="flex items-center gap-1.5">
                <Link href={href} className="py-1 underline-offset-4 hover:text-ink hover:underline">
                  {label}
                </Link>
                <ChevronRight className="size-4" aria-hidden="true" />
              </li>
            ),
          )}
        </ol>
      </nav>
    </>
  );
}
