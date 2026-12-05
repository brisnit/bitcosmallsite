import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { ContactCTA } from "@/components/ContactCTA";
import { Parallax } from "@/components/Parallax";
import { ProductFeature } from "@/components/ProductFeature";
import { industries, products } from "@/lib/products";
import { site } from "@/lib/site";

const d = (ms: number) => ({ ["--delay" as string]: `${ms}ms` });

/** About-section lineup. `scale` = height relative to the hole opener (from the BITCO flyer lineup). */
const lineup = [
  { src: "/products/lineup/pdc.png", width: 915, height: 1400, scale: 0.68, alt: "BITCO PDC bit" },
  { src: "/products/lineup/hole-opener.png", width: 783, height: 1400, scale: 1, alt: "BITCO hole opener" },
  { src: "/products/lineup/mill-tooth.png", width: 1009, height: 1400, scale: 0.68, alt: "BITCO mill tooth tricone bit" },
  { src: "/products/lineup/tci-button.png", width: 1041, height: 1325, scale: 0.6, alt: "BITCO TCI button tricone bit" },
].map((t) => ({ ...t, col: +((t.width / t.height) * t.scale).toFixed(4) }));

const reasons = [
  {
    title: "Extensive West Coast inventory",
    text: "Bit families and sizes held locally in Bakersfield, with availability treated as part of the spec.",
  },
  {
    title: "Knowledgeable product specialists",
    text: "People who know the tools — cutting structures, connections and sizes — and can tell you what fits.",
  },
  {
    title: "Solutions for varied applications",
    text: "From water wells to oil and gas, standard bits to custom hole openers built in-house to size.",
  },
  {
    title: "Practical, responsive service",
    text: "Call and talk to someone who understands drilling. Straight answers, quick follow-through.",
  },
];

export default function Home() {
  return (
    <>
      {/* ───────────── A · Hero ───────────── */}
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_78%_38%,rgb(30_50_99/0.95)_0%,rgb(30_50_99/0.35)_45%,transparent_75%)]" />
          <div className="absolute bottom-[-10%] right-[8%] h-[38%] w-[46%] rounded-[50%] bg-orange/25 blur-[90px]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="container-x relative grid flex-1 items-center gap-6 pb-10 pt-[calc(var(--header-h)+2.5rem)] md:grid-cols-12 md:pb-16">
          <div className="relative z-10 md:col-span-7 lg:col-span-7">
            <p className="eyebrow fade-up text-white/85" style={d(100)}>
              Downhole drilling solutions
            </p>
            <h1 id="hero-title" className="display mt-7 text-[clamp(3.6rem,8.6vw,9.75rem)]">
              <span className="line-mask">
                <span style={d(200)}>Engineered</span>
              </span>
              <span className="line-mask">
                <span style={d(310)}>for confidence</span>
              </span>
              <span className="line-mask">
                <span style={d(420)} className="text-orange">
                  downhole.
                </span>
              </span>
            </h1>
            <p className="lead fade-up mt-8 max-w-[32rem] text-white/80" style={d(650)}>
              Drilling bits, tooling, and practical expertise to help you get the job done.
            </p>
            <div className="fade-up mt-10 flex flex-col gap-4 sm:flex-row" style={d(780)}>
              <Link href="/products" className="btn">
                Explore our products <Arrow />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Contact BITCO
              </Link>
            </div>
          </div>

          <div className="relative md:col-span-5 md:h-full">
            <Parallax speed={0.1} className="relative mx-auto aspect-[925/1415] w-[min(78vw,26rem)] md:absolute md:inset-y-[-2%] md:right-[-4%] md:aspect-auto md:w-[115%] lg:right-0 lg:w-[105%]">
              <div className="hero-media-in absolute inset-0" style={d(350)}>
                <Image
                  src="/products/pdc-bit.png"
                  alt="BITCO PDC drill bit"
                  fill
                  preload
                  sizes="(min-width: 768px) 45vw, 78vw"
                  quality={85}
                  className="object-contain drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)]"
                />
              </div>
            </Parallax>
          </div>
        </div>

        <div className="fade-up relative border-t border-white/10" style={d(950)}>
          <div className="container-x flex items-center justify-between py-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            <span>Bakersfield, California</span>
            <span className="hidden sm:inline">Since {site.since}</span>
            <a href={site.phone.href} className="link-line text-white/85 hover:text-white">
              {site.phone.display}
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── B · About ───────────── */}
      <section aria-labelledby="about-title" className="section-y relative isolate overflow-hidden bg-navy text-white">
        <BackgroundVideo
          src="/video/threads.mp4"
          poster="/video/threads-poster.jpg"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        {/* Navy wash keeps the type legible over the footage */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(30_50_99/0.9)_0%,rgb(30_50_99/0.76)_45%,rgb(30_50_99/0.48)_100%)] max-lg:bg-[rgb(30_50_99/0.8)]"
        />
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p data-reveal className="eyebrow text-white/80">
              About BITCO
            </p>
            <h2 id="about-title" data-reveal style={d(60)} className="display display-lg mt-8">
              The right tools.
              <br />
              <span className="text-orange">The right people.</span>
            </h2>
            <p data-reveal style={d(140)} className="lead mt-9 max-w-lg text-white/80">
              BITCO supplies drill bits and downhole tooling to drilling contractors across the West Coast from
              Bakersfield, California. We keep an extensive inventory on hand, know the tools we sell, and give you a
              straight answer on what will work in your hole.
            </p>
            <dl data-reveal style={d(200)} className="mt-10 grid grid-cols-3 gap-4 border-t sm:gap-6 border-white/15 pt-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-white/60">In business</dt>
                <dd className="display mt-2 text-[clamp(1.35rem,5.8vw,2.25rem)] not-italic">Since {site.since}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-white/60">Based in</dt>
                <dd className="display mt-2 text-[clamp(1.35rem,5.8vw,2.25rem)] not-italic">Bakersfield</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-white/60">Serving</dt>
                <dd className="display mt-2 text-[clamp(1.35rem,5.8vw,2.25rem)] not-italic">West Coast</dd>
              </div>
            </dl>
            <div data-reveal style={d(260)} className="mt-10">
              <Link href="/about" className="arrow-link text-white hover:text-white">
                <span className="rule" aria-hidden="true" />
                More about BITCO
                <Arrow />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            {/* Four individual tools on one baseline. Column widths are each tool's
                aspect ratio × its height relative to the hole opener, so images are
                only ever scaled uniformly (never cropped or stretched). */}
            <ul
              aria-label="BITCO drilling tools"
              className="mx-auto grid max-w-[42rem] items-end gap-x-[3%] lg:max-w-none"
              style={{ gridTemplateColumns: lineup.map((t) => `minmax(0,${t.col}fr)`).join(" ") }}
            >
              {lineup.map((t, i) => (
                <li key={t.src} data-reveal style={d(i * 120)} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[3%] bottom-0 aspect-[7/1] translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(8_14_30/0.55),transparent)] blur-[2px]"
                  />
                  <Image
                    src={t.src}
                    alt={t.alt}
                    width={t.width}
                    height={t.height}
                    sizes="(min-width: 1024px) 15vw, 26vw"
                    className="relative h-auto w-full drop-shadow-[0_18px_22px_rgb(8_14_30/0.45)]"
                    quality={85}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── C · Featured products ───────────── */}
      <section aria-labelledby="products-title" className="section-y bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-8 border-b border-[var(--line-light)] pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p data-reveal className="eyebrow text-navy">
                Featured products
              </p>
              <h2 id="products-title" data-reveal style={d(60)} className="display display-lg mt-7 max-w-[14ch] text-navy">
                Tools that go to work.
              </h2>
            </div>
            <div data-reveal style={d(120)} className="max-w-sm">
              <p className="text-muted">
                Six core product lines, stocked and supported from Bakersfield. Ask about sizes, connections and
                availability.
              </p>
              <Link href="/products" className="arrow-link mt-6 text-navy hover:text-ink">
                <span className="rule" aria-hidden="true" />
                All products
                <Arrow />
              </Link>
            </div>
          </div>

          <div className="mt-16 space-y-24 md:mt-24 md:space-y-36">
            {products.map((p, i) => (
              <ProductFeature key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── D · Industries ───────────── */}
      <section aria-labelledby="industries-title" className="section-y relative overflow-hidden bg-ink text-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p data-reveal className="eyebrow text-white/80">
                Industries &amp; applications
              </p>
              <h2 id="industries-title" data-reveal style={d(60)} className="display display-lg mt-8">
                Wherever
                <br />
                the hole goes.
              </h2>
              <p data-reveal style={d(120)} className="lead mt-8 max-w-md text-white/70">
                BITCO tooling works across the West Coast&apos;s drilling markets — from shallow water wells to deep
                geothermal.
              </p>
              <div data-reveal="fade" style={d(200)} className="relative mt-12 hidden aspect-[1242/1800] w-56 lg:block">
                <div aria-hidden="true" className="absolute inset-[-20%] rounded-full bg-[radial-gradient(closest-side,rgb(30_50_99/0.9),transparent)]" />
                <Image
                  src="/products/tci-button-bit.png"
                  alt="BITCO TCI tricone button bit"
                  fill
                  sizes="224px"
                  className="object-contain drop-shadow-[0_30px_30px_rgb(0_0_0/0.6)]"
                />
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {industries.map((ind, i) => (
              <li
                key={ind.name}
                data-reveal
                style={d(i * 50)}
                className="group grid grid-cols-[3.25rem_1fr] gap-x-4 border-t border-white/12 py-8 last:border-b sm:grid-cols-[5rem_1fr] md:py-10"
              >
                <span className="index-num pt-2 text-lg text-orange">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-[clamp(2.4rem,5vw,4.5rem)] transition-transform duration-500 ease-brand group-hover:translate-x-2">
                    {ind.name}
                  </h3>
                  <p className="mt-3 max-w-lg text-white/65">{ind.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── E · Why BITCO ───────────── */}
      <section aria-labelledby="why-title" className="section-y bg-mist">
        <div className="container-x">
          <p data-reveal className="eyebrow text-navy">
            Why BITCO
          </p>
          <h2 id="why-title" data-reveal style={d(60)} className="display display-lg mt-7 max-w-[16ch] text-navy">
            What you can count on.
          </h2>
          <ul className="mt-16 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <li key={r.title} data-reveal style={d(i * 90)} className="group relative border-t border-[var(--line-light)] pt-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-[3px] w-12 bg-orange transition-[width] duration-500 ease-brand group-hover:w-full"
                />
                <span className="index-num text-lg text-navy/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display display-sm mt-6 text-navy">{r.title}</h3>
                <p className="mt-4 pb-8 text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── F · Contact CTA ───────────── */}
      <ContactCTA />
    </>
  );
}
