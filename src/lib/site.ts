/**
 * Verified company facts.
 * Sources: the current BITCO website (address, phone, email) and the
 * BITCO, Inc. trade show flyer (founding year, connections, size ranges).
 * Do not add facts here without a source.
 */
export const site = {
  name: "BITCO Inc.",
  shortName: "BITCO",
  tagline: "Downhole drilling tools — Bakersfield, California",
  description:
    "BITCO Inc. supplies drill bits, hole openers and downhole tooling from Bakersfield, California — with an extensive West Coast inventory and people who know the tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bitcosmallsite.vercel.app",
  since: 1995,
  phone: {
    display: "661.834.4348",
    href: "tel:+16618344348",
  },
  email: {
    display: "eranhenderson@gmail.com",
    href: "mailto:eranhenderson@gmail.com",
  },
  address: {
    street: "5528 Gusher Court",
    city: "Bakersfield",
    region: "CA",
    postal: "93308",
    country: "US",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=5528+Gusher+Court+Bakersfield+CA+93308",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
