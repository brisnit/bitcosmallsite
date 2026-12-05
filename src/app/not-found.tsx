import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink text-white">
      <div className="container-x pt-[var(--header-h)]">
        <p className="eyebrow text-white/70">Error 404</p>
        <h1 className="display display-xl mt-8">Off target.</h1>
        <p className="lead mt-8 max-w-lg text-white/75">That page doesn&apos;t exist. Let&apos;s get you back on the hole.</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="btn">
            Back to home <Arrow />
          </Link>
          <Link href="/products" className="btn btn-ghost">
            View products
          </Link>
        </div>
      </div>
    </section>
  );
}
