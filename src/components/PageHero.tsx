import type { ReactNode } from "react";

/** Interior page hero: dark, typographic, with a staggered headline reveal. */
export function PageHero({
  eyebrow,
  lines,
  intro,
  children,
}: {
  eyebrow: string;
  lines: string[];
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_85%_0%,rgb(30_50_99/0.85)_0%,transparent_70%)]"
      />
      <div className="container-x relative pb-[clamp(4rem,9vw,8rem)] pt-[calc(var(--header-h)+clamp(4rem,10vw,9rem))]">
        <p className="eyebrow fade-up text-white/80" style={{ ["--delay" as string]: "80ms" }}>
          {eyebrow}
        </p>
        <h1 className="display display-xl mt-8">
          {lines.map((line, i) => (
            <span key={line} className="line-mask">
              <span style={{ ["--delay" as string]: `${180 + i * 110}ms` }}>{line}</span>
            </span>
          ))}
        </h1>
        {intro && (
          <div className="lead fade-up mt-10 max-w-2xl text-white/75" style={{ ["--delay" as string]: "520ms" }}>
            {intro}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
