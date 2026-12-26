/**
 * Single source of truth for business details.
 *
 * Every page, the footer, the contact buttons and the JSON-LD read from here.
 * Fields set to `null` have NOT been verified. The site shows a neutral
 * placeholder for them and leaves them out of structured data. Fill them in
 * only with details confirmed by the shop owner.
 */
export const business = {
  name: "Madaan Book Store",
  address: {
    street: "S-8, Shiv Market, Masjid Road, Jangpura, Bhogal",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110014",
    country: "India",
    countryCode: "IN",
  },

  /** International format, e.g. "+91XXXXXXXXXX". */
  phone: "+918826302320",
  /** International format. Set only if the shop uses this number on WhatsApp. */
  whatsapp: "+918826302320",
  /**
   * Opening hours, e.g.
   * [{ label: "Monday to Saturday", days: ["Monday", ...], opens: "10:00", closes: "20:00" }]
   */
  hours: null,
  /** Coordinates of the shop, e.g. { latitude: 0, longitude: 0 }. */
  geo: null,
};

const { address } = business;

export const fullAddress = `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}, ${address.country}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${business.name}, ${fullAddress}`,
)}`;

/**
 * Map preview. Searching by name and address brings up the shop's own Google
 * Maps listing. The "Embed a map" link from that listing also works here.
 */
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${business.name}, ${fullAddress}`,
)}&z=17&output=embed`;

/** "+918826302320" -> "+91 88263 02320" */
export const phoneDisplay = business.phone?.replace(
  /^(\+91)(\d{5})(\d{5})$/,
  "$1 $2 $3",
);

export const phoneUrl = business.phone ? `tel:${business.phone}` : null;

export const whatsappUrl = business.whatsapp
  ? `https://wa.me/${business.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
      "Hello, I'd like to check if an item is available.",
    )}`
  : null;
