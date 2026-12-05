import Link from "next/link";
import { nav, site } from "@/lib/site";
import { products } from "@/lib/products";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-14 py-20 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Logo width={150} />
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-white/60">
            Drill bits, hole openers and downhole tooling — supplied from Bakersfield, California since {site.since}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow text-white/50">Site</h2>
          <ul className="mt-6 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-line text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow text-white/50">Products</h2>
          <ul className="mt-6 space-y-3">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products#${p.slug}`} className="link-line text-white/80 hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic md:col-span-3">
          <h2 className="eyebrow text-white/50">Contact</h2>
          <ul className="mt-6 space-y-3 text-white/80">
            <li>
              <a href={site.phone.href} className="display text-3xl text-white">
                {site.phone.display}
              </a>
            </li>
            <li>
              <a href={site.email.href} className="link-line break-all hover:text-white">
                {site.email.display}
              </a>
            </li>
            <li>
              <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="link-line hover:text-white">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs uppercase tracking-[0.18em] text-white/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} BITCO Inc. All rights reserved.</p>
          <p>Bakersfield, California</p>
        </div>
      </div>
    </footer>
  );
}
