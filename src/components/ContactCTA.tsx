import Link from "next/link";
import { site } from "@/lib/site";
import { Arrow } from "./Arrow";

export function ContactCTA({
  title = "Let's get to work.",
  text = "Tell us what you're drilling. We'll help you find the right tooling for the job.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy text-white">
      {/* Oversized outlined wordmark as a quiet backdrop */}
      <p
        aria-hidden="true"
        className="display pointer-events-none absolute -bottom-[0.18em] right-[-0.04em] select-none text-[clamp(10rem,34vw,34rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.09)]"
      >
        BITCO
      </p>
      <div className="container-x section-y relative">
        <span data-reveal="rule" className="block h-[6px] w-24 bg-orange" />
        <h2 id="cta-title" data-reveal className="display display-xl mt-10 max-w-[12ch]">
          {title}
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <p data-reveal style={{ ["--delay" as string]: "100ms" }} className="lead max-w-xl text-white/80 md:col-span-6">
            {text}
          </p>
          <div
            data-reveal
            style={{ ["--delay" as string]: "200ms" }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center md:col-span-6 md:justify-end"
          >
            <Link href="/contact" className="btn">
              Contact BITCO <Arrow />
            </Link>
            <a href={site.phone.href} className="btn btn-ghost">
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
