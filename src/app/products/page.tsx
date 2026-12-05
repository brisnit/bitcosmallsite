import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { ContactCTA } from "@/components/ContactCTA";
import { PageHero } from "@/components/PageHero";
import { ProductFeature } from "@/components/ProductFeature";
import { moreOfferings, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "PDC bits, mill tooth and TCI tricone bits, hole openers, bit breakers and lifting tools — plus drag bits, DTH hammers, stabilizers, subs and bit repair from BITCO in Bakersfield, CA.",
  alternates: { canonical: "/products" },
  openGraph: { url: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        lines={["Drilling tools,", "ready to run."]}
        intro={
          <p>
            Bits, hole openers and rig-floor tooling for water well, oil and gas, mining, construction and geothermal
            work. Tell us the hole size, formation and connection — we&apos;ll confirm fit and availability.
          </p>
        }
      >
        <nav aria-label="Product lines" className="fade-up mt-14" style={{ ["--delay" as string]: "640ms" }}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/12 pt-6">
            {products.map((p, i) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="group inline-flex items-baseline gap-2 text-white/75 hover:text-white">
                  <span className="index-num text-sm text-orange">{String(i + 1).padStart(2, "0")}</span>
                  <span className="link-line font-display text-lg font-semibold uppercase tracking-[0.08em]">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section aria-label="Product lines" className="section-y bg-white">
        <div className="container-x space-y-28 md:space-y-40">
          {products.map((p, i) => (
            <ProductFeature key={p.slug} product={p} index={i} detailed headingLevel="h2" />
          ))}
        </div>
      </section>

      <section aria-labelledby="more-title" className="section-y bg-mist">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p data-reveal className="eyebrow text-navy">
                Also from BITCO
              </p>
              <h2 id="more-title" data-reveal style={{ ["--delay" as string]: "60ms" }} className="display display-lg mt-7 text-navy">
                More tools &amp; services
              </h2>
            </div>
            <p data-reveal style={{ ["--delay" as string]: "120ms" }} className="text-muted md:col-span-5">
              Beyond the core lines, BITCO supplies and services the rest of the bottom-hole assembly. Call to confirm
              sizes and lead times.
            </p>
          </div>

          <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {moreOfferings.map((o, i) => (
              <li
                key={o.name}
                data-reveal
                style={{ ["--delay" as string]: `${(i % 3) * 80}ms` }}
                className="group relative border-t border-[var(--line-light)] py-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-[3px] w-10 bg-orange transition-[width] duration-500 ease-brand group-hover:w-full"
                />
                <h3 className="display display-sm text-navy">{o.name}</h3>
                <p className="mt-3 max-w-sm text-muted">{o.text}</p>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-10">
            <Link href="/contact?product=Other%20tooling" className="btn btn-navy">
              Ask about other tooling <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA
        title="Need a size or connection?"
        text="Send us the hole size, formation and connection. We'll check inventory and get back to you with what fits."
      />
    </>
  );
}
