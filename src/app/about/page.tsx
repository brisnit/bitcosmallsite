import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { ContactCTA } from "@/components/ContactCTA";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "BITCO Inc. has supplied drill bits and downhole tooling from Bakersfield, California since 1995 — with an extensive West Coast inventory and product specialists who know the tools.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const d = (ms: number) => ({ ["--delay" as string]: `${ms}ms` });

const principles = [
  {
    title: "Start with the job",
    text: "Hole size, formation, depth and connection. Tell us what you're drilling and we'll work from there — you don't need a part number.",
  },
  {
    title: "Availability is part of the spec",
    text: "The right tool isn't much use if it's weeks away. We check what's on the shelf before we recommend it.",
  },
  {
    title: "Confirm before it ships",
    text: "Size, connection and cutting structure are confirmed with you before a tool leaves Bakersfield.",
  },
];

const capabilities = [
  "PDC, mill tooth and TCI tricone bits",
  "Custom hole openers built in-house to size",
  "Bit breakers, lifters and handling tools",
  "Drag bits and DTH hammers & bits",
  "Custom stabilizers, subs and adapters",
  "Bit repair, re-tipping and reconditioning",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BITCO"
        lines={["Since 1995.", "Bakersfield,", "California."]}
        intro={
          <p>
            BITCO supplies drill bits, hole openers and downhole tooling to drilling contractors across the West
            Coast — from inventory, with people who know the tools.
          </p>
        }
      />

      {/* Story */}
      <section aria-labelledby="story-title" className="section-y bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p data-reveal className="eyebrow text-navy">
              Who we are
            </p>
            <h2 id="story-title" data-reveal style={d(60)} className="display display-lg mt-7 text-navy">
              The right tools. The right people.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            <p data-reveal style={d(100)} className="lead text-ink">
              BITCO Inc. is a drilling tools company based in Bakersfield, California. We supply drill bits, hole
              openers and downhole tooling to contractors working in water well, oil and gas, mining, construction,
              geothermal and exploration drilling.
            </p>
            <p data-reveal style={d(160)}>
              Our business has two halves. The first is inventory: we hold an extensive range of bit families and sizes
              on the West Coast, so the tool you need is close by. The second is knowing which tool belongs in your
              hole — the formation, the size, the connection — and saying so plainly.
            </p>
            <p data-reveal style={d(220)}>
              When the catalog doesn&apos;t cover it, we build it. BITCO manufactures custom hole openers in-house to the
              size required, makes subs and adapters to order, threads to any connection, and repairs and re-tips the
              tools you already own.
            </p>
          </div>
        </div>
      </section>

      {/* Image band */}
      <section aria-label="BITCO products" className="bg-white pb-[clamp(5rem,11vw,10rem)]">
        <div className="container-x">
          <figure>
            <div data-reveal="image" className="overflow-hidden">
              <div className="reveal-media">
                <Image
                  src="/images/bitco-lineup.jpg"
                  alt="BITCO PDC bit, hole opener, mill tooth tricone and TCI tricone bit lined up on a reflective floor"
                  width={1420}
                  height={745}
                  sizes="(min-width: 1520px) 1420px, 100vw"
                  className="h-auto w-full"
                  quality={85}
                />
              </div>
            </div>
            <figcaption data-reveal className="mt-4 flex items-center gap-3 text-sm text-muted">
              <span aria-hidden="true" className="h-[2px] w-6 bg-orange" />
              PDC bit, hole opener, mill tooth and TCI tricone bits.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* How we work */}
      <section aria-labelledby="how-title" className="section-y bg-navy text-white">
        <div className="container-x">
          <p data-reveal className="eyebrow text-white/80">
            How we work
          </p>
          <h2 id="how-title" data-reveal style={d(60)} className="display display-lg mt-7 max-w-[14ch]">
            Practical from the first call.
          </h2>
          <ol className="mt-16 grid gap-x-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} data-reveal style={d(i * 100)} className="relative border-t border-white/15 py-9">
                <span aria-hidden="true" className="absolute -top-px left-0 h-[3px] w-10 bg-orange" />
                <span className="index-num text-lg text-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display display-sm mt-5">{p.title}</h3>
                <p className="mt-4 max-w-sm text-white/70">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Capabilities + location */}
      <section aria-labelledby="cap-title" className="section-y bg-mist">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p data-reveal className="eyebrow text-navy">
              What we supply
            </p>
            <h2 id="cap-title" data-reveal style={d(60)} className="display display-md mt-7 text-navy">
              One call for the bottom-hole assembly.
            </h2>
            <ul className="mt-10 divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
              {capabilities.map((c, i) => (
                <li key={c} data-reveal style={d(i * 50)} className="flex items-center gap-5 py-4 text-lg text-ink">
                  <span className="index-num w-6 text-sm text-navy/50">{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-10">
              <Link href="/products" className="arrow-link text-navy hover:text-ink">
                <span className="rule" aria-hidden="true" />
                View products
                <Arrow />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div data-reveal style={d(120)} className="bg-ink p-8 text-white sm:p-12">
              <p className="eyebrow text-white/70">Where we are</p>
              <p className="display mt-8 text-5xl sm:text-6xl">Bakersfield, California</p>
              <address className="mt-8 not-italic leading-relaxed text-white/75">
                {site.name}
                <br />
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
              </address>
              <div className="mt-10 flex flex-col gap-3">
                <a href={site.phone.href} className="btn">
                  Call {site.phone.display}
                </a>
                <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span> <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
