import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { Arrow } from "./Arrow";

/**
 * Editorial product row: a large stage for the tool, opposite oversized type.
 * Images always use object-fit: contain so the tool is never cropped.
 */
export function ProductFeature({
  product,
  index,
  detailed = false,
  headingLevel = "h3",
}: {
  product: Product;
  index: number;
  detailed?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const flip = index % 2 === 1;
  const Heading = headingLevel;
  const num = String(index + 1).padStart(2, "0");
  const wide = product.image.width / product.image.height > 1.3;
  const inquiry = `/contact?product=${encodeURIComponent(product.name)}`;

  return (
    <article
      id={product.slug}
      className="product-row grid scroll-mt-28 items-center gap-y-10 md:grid-cols-12 md:gap-x-10 lg:gap-x-16"
      aria-labelledby={`${product.slug}-title`}
    >
      {/* Image stage */}
      <div className={["md:col-span-7", flip ? "md:order-2" : ""].join(" ")}>
        <div data-reveal="image" className="product-stage relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] md:aspect-[6/5]">
          <span
            aria-hidden="true"
            className="index-num absolute left-5 top-4 z-10 text-sm tracking-[0.3em] text-navy/50 sm:left-7 sm:top-6"
          >
            {num} / 06
          </span>
          <div className="reveal-media absolute inset-0">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className={["product-img", wide ? "p-[9%]" : "px-[14%] py-[8%]"].join(" ")}
              quality={85}
            />
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className={["md:col-span-5", flip ? "md:order-1" : ""].join(" ")}>
        <p data-reveal className="index-num text-2xl text-orange">
          {num}
        </p>
        <Heading
          id={`${product.slug}-title`}
          data-reveal
          style={{ ["--delay" as string]: "60ms" }}
          className="display display-lg mt-3 text-navy"
        >
          {product.name}
        </Heading>
        <span data-reveal="rule" style={{ ["--delay" as string]: "120ms" }} className="mt-7 block h-[3px] w-16 bg-orange" />
        <p data-reveal style={{ ["--delay" as string]: "160ms" }} className="lead mt-7 max-w-md text-muted">
          {detailed ? product.description : product.lede}
        </p>

        {detailed && (
          <div data-reveal style={{ ["--delay" as string]: "220ms" }} className="mt-9 space-y-7">
            <ul className="space-y-2.5">
              {product.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-ink">
                  <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-3 flex-none bg-orange" />
                  {pt}
                </li>
              ))}
            </ul>
            <dl className="grid gap-6 border-t border-[var(--line-light)] pt-6 sm:grid-cols-2">
              {product.sizes && (
                <div>
                  <dt className="eyebrow text-navy before:hidden">Sizes</dt>
                  <dd className="mt-2 font-display text-xl font-semibold text-ink">{product.sizes}</dd>
                </div>
              )}
              {product.applications && (
                <div>
                  <dt className="eyebrow text-navy before:hidden">Typical applications</dt>
                  <dd className="mt-2 text-ink">{product.applications.join(" · ")}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        <div data-reveal style={{ ["--delay" as string]: "260ms" }} className="mt-10">
          <Link href={inquiry} className="arrow-link text-navy hover:text-ink">
            <span className="rule" aria-hidden="true" />
            Inquire about {product.name}
            <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}
