import type { Metadata } from "next";
import { Suspense } from "react";
import { Arrow } from "@/components/Arrow";
import { ContactForm, ContactFormStatic } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call BITCO Inc. at 661.834.4348 or email us. 5528 Gusher Court, Bakersfield, CA 93308.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

const d = (ms: number) => ({ ["--delay" as string]: `${ms}ms` });

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact BITCO"
        lines={["Tell us what", "you're drilling."]}
        intro={<p>Hole size, formation, connection — or just the problem. We&apos;ll help you find the right tooling for the job.</p>}
      />

      <section aria-label="Contact details" className="bg-white">
        <div className="container-x grid gap-16 py-[clamp(4rem,9vw,8rem)] lg:grid-cols-12 lg:gap-20">
          {/* Direct contact */}
          <div className="lg:col-span-5">
            <div data-reveal>
              <p className="eyebrow text-navy">Call</p>
              <a
                href={site.phone.href}
                className="display group mt-5 flex w-fit items-center gap-4 text-[clamp(3.25rem,6.5vw,5.75rem)] text-navy transition-colors duration-200 hover:text-ink"
              >
                {site.phone.display}
                <Arrow className="hidden h-6 w-9 text-orange transition-transform duration-200 group-hover:translate-x-1 sm:block" />
              </a>
            </div>

            <dl className="mt-14 space-y-10 border-t border-[var(--line-light)] pt-10">
              <div data-reveal style={d(80)}>
                <dt className="eyebrow text-navy">Email</dt>
                <dd className="mt-4">
                  <a href={site.email.href} className="link-line break-all text-xl font-medium text-ink">
                    {site.email.display}
                  </a>
                </dd>
              </div>
              <div data-reveal style={d(140)}>
                <dt className="eyebrow text-navy">Visit</dt>
                <dd className="mt-4 text-xl leading-relaxed text-ink">
                  <address className="not-italic">
                    {site.name}
                    <br />
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region} {site.address.postal}
                  </address>
                  <a
                    href={site.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link mt-5 text-base text-navy hover:text-ink"
                  >
                    <span className="rule" aria-hidden="true" />
                    Get directions
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div data-reveal style={d(120)} className="bg-mist p-6 sm:p-10 lg:p-12">
              <h2 className="display display-md text-navy">Send a message</h2>
              <p className="mt-4 max-w-lg text-muted">
                Fill this in and we&apos;ll open a pre-written email in your mail app, addressed to BITCO. Just press
                send.
              </p>
              <Suspense fallback={<ContactFormStatic />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
