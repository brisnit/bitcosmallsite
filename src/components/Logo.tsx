import Image from "next/image";

/** Official BITCO wordmark (white, with orange rule). For dark backgrounds. */
export function Logo({ className = "", width = 104, preload = false }: { className?: string; width?: number; preload?: boolean }) {
  return (
    <Image
      src="/brand/bitco-logo.svg"
      alt="BITCO Drilling Tools"
      width={width}
      height={Math.round((width * 1691) / 3648)}
      className={className}
      preload={preload}
      unoptimized
    />
  );
}
