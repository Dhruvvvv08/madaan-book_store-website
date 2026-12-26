import { business, directionsUrl } from "@/data/business";

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "NEXT_PUBLIC_SITE_URL is not set: canonical URLs and the sitemap will point to localhost.",
    );
  }
  return "http://localhost:3000";
}

/** Public origin, used for canonicals, the sitemap and structured data. */
export const siteUrl = resolveSiteUrl();

export const absoluteUrl = (path = "/") =>
  path === "/" ? siteUrl : `${siteUrl}${path}`;

const ogImage = {
  url: "/images/og.png",
  width: 1200,
  height: 630,
  alt: "Madaan Book Store, books and stationery in Jangpura, New Delhi",
};

/** Builds the complete metadata object for a page. */
export function pageMetadata({ title, description, path }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: business.name,
      url: absoluteUrl(path),
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Verified details only: anything still `null` in business.js is omitted. */
export function businessJsonLd() {
  const { address, phone, hours, geo } = business;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "BookStore"],
    "@id": `${siteUrl}/#store`,
    name: business.name,
    url: siteUrl,
    logo: absoluteUrl("/images/logo.png"),
    image: absoluteUrl("/images/og.png"),
    description:
      "Neighbourhood book and stationery store in Jangpura, Bhogal, New Delhi.",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    hasMap: directionsUrl,
    ...(phone && { telephone: phone }),
    ...(geo && { geo: { "@type": "GeoCoordinates", ...geo } }),
    ...(hours && {
      openingHoursSpecification: hours.map(({ days, opens, closes }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days,
        opens,
        closes,
      })),
    }),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}
