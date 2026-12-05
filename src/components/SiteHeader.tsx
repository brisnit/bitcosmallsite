"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Arrow } from "./Arrow";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setHidden(false);
  }

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      // Keep focus inside the open menu (toggle button + panel).
      if (e.key === "Tab" && panelRef.current) {
        const items = [toggle, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled || open;

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-brand",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
        solid ? "border-b border-white/10 bg-ink/92 backdrop-blur-md" : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-orange focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <div className="container-x flex h-[var(--header-h)] items-center justify-between">
        <Link href="/" aria-label="BITCO home" className="relative z-[51] -my-2 block py-2">
          <Logo width={96} preload />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8">
            {nav.slice(0, 3).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group relative py-2 font-display text-[1.05rem] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors duration-200 hover:text-white aria-[current=page]:text-white"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-orange transition-transform duration-300 ease-brand",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    ].join(" ")}
                  />
                </Link>
              </li>
            ))}
          </ul>
          <a href={site.phone.href} className="link-line hidden text-sm font-medium tracking-wide text-white/80 hover:text-white lg:inline">
            {site.phone.display}
          </a>
          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className="btn !min-h-11 !px-5 !text-base"
          >
            Contact <Arrow />
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="relative z-[51] -mr-2 flex h-12 w-12 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-7" aria-hidden="true">
            <span
              className={[
                "absolute left-0 h-[2px] w-full bg-white transition-transform duration-300 ease-brand",
                open ? "top-[5px] rotate-45" : "top-0",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 h-[2px] bg-orange transition-all duration-300 ease-brand",
                open ? "top-[5px] w-full -rotate-45 bg-white" : "top-[10px] w-2/3",
              ].join(" ")}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-0 top-0 z-50 flex h-dvh flex-col bg-navy px-[var(--gutter)] pb-10 pt-[calc(var(--header-h)+2rem)] md:hidden"
      >
        <nav aria-label="Mobile" className="flex-1">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="fade-up overflow-hidden" style={{ ["--delay" as string]: `${80 + i * 60}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="display flex items-center justify-between border-b border-white/15 py-4 text-[3.25rem] text-white aria-[current=page]:text-orange"
                >
                  {item.label}
                  <Arrow className="h-5 w-7 text-orange" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="fade-up space-y-2 text-white" style={{ ["--delay" as string]: "360ms" }}>
          <p className="eyebrow text-white/70">Call or email</p>
          <a href={site.phone.href} className="display block text-4xl">
            {site.phone.display}
          </a>
          <a href={site.email.href} className="block break-all text-white/80 underline decoration-white/30 underline-offset-4">
            {site.email.display}
          </a>
        </div>
      </div>
    </header>
  );
}
