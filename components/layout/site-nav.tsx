"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LiquidGlass } from "./liquid-glass";

const NAV_LINKS = [
  { href: "/#products", label: "Products" },
  { href: "/#work", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#freelancing", label: "Freelance" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

const navLinkClassName =
  "text-ink-2 hover:bg-foreground/5 hover:text-foreground rounded-full px-4 py-2.5 text-[0.875rem] leading-normal font-bold lowercase transition-colors duration-200 md:px-4.5 md:text-[0.96rem]";

const mobileNavLinkClassName =
  "text-foreground hover:bg-foreground/5 flex min-h-11 items-center rounded-2xl px-4 text-[1rem] font-bold lowercase transition-colors duration-200";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // The link row only fits from ~560px up (verified against the rendered nav — below
  // that, "Skills"/"Contact" would silently overflow the pill's `overflow-hidden`
  // and become unreachable), so everything narrower gets this menu instead.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed top-4.5 left-1/2 z-50 w-max max-w-[calc(100%-2.5rem)] -translate-x-1/2 max-[760px]:w-[calc(100%-2.5rem)] md:w-[min(44rem,calc(100vw-3rem))] md:max-w-none"
    >
      <LiquidGlass>
        <Link
          href="/#top"
          onClick={() => setOpen(false)}
          className="text-foreground mr-1 inline-flex shrink-0 items-center gap-2.5 pr-4 pl-2 text-[1.02rem] font-[750] tracking-[-0.035em] max-[760px]:mr-0 max-[760px]:pr-2 max-[760px]:pl-2"
        >
          sohail
        </Link>
        <div className="hidden justify-end md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClassName}>
              {link.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="text-foreground hover:bg-foreground/5 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200 md:hidden"
        >
          <span aria-hidden="true" className="relative flex size-4 flex-col items-center justify-center gap-[5px]">
            <span
              className={`h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200 ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
            />
            <span className={`h-[1.5px] w-4 rounded-full bg-current transition-opacity duration-150 ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </LiquidGlass>
      {open && (
        <div
          id="site-nav-menu"
          className="border-line bg-paper-glass-strong animate-[nav-menu-in_0.18s_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none mt-2 grid gap-1 rounded-[1.5rem] border p-2 shadow-[0_0_1px_0_oklch(0_0_0_/_0.15),0_16px_30px_-22px_oklch(0_0_0_/_0.18)] backdrop-blur-xl md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={mobileNavLinkClassName}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
