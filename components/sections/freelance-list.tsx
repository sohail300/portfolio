"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { FREELANCE_PROJECTS } from "./freelance-work-section";
import type { GradientCardVariant } from "../ui/gradient-card";

// Matches each tone's base color in gradient-card.tsx, so the hover accent here (and the
// floating preview's border) ties back to the same color as that project's detail page.
const TONE_ACCENT: Record<GradientCardVariant, string> = {
  pink: "oklch(0.58 0.15 310)",
  green: "oklch(0.6 0.12 140)",
  typescript: "oklch(0.5671 0.1399 253.3)",
  amethyst: "oklch(0.52 0.13 304)",
  gray: "oklch(0.46 0.013 260)",
  orange: "oklch(0.62 0.16 48)",
  red: "oklch(0.57 0.15 25)",
  rose: "oklch(0.6 0.16 355)",
  gold: "oklch(0.62 0.125 88)",
  emerald: "oklch(0.46 0.1 163)",
};

const ARROW_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-full">
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";
function subscribeHoverCapable(callback: () => void) {
  const mql = window.matchMedia(HOVER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}
function getHoverCapableSnapshot() {
  return window.matchMedia(HOVER_QUERY).matches;
}
function getHoverCapableServerSnapshot() {
  return false;
}

export function FreelanceList() {
  const [hovered, setHovered] = useState<number | null>(null);
  // Whether the pointer is fine/hover-capable can't be known on the server, so this reads false
  // during SSR/hydration and syncs to the real value right after — useSyncExternalStore handles
  // that split without risking a hydration mismatch the way a post-mount setState would.
  const previewReady = useSyncExternalStore(
    subscribeHoverCapable,
    getHoverCapableSnapshot,
    getHoverCapableServerSnapshot,
  );
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    function tick() {
      current.current.x += (target.current.x - current.current.x) * 0.18;
      current.current.y += (target.current.y - current.current.y) * 0.18;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -115%)`;
      }
      raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  return (
    <div
      className="relative"
      onMouseMove={(event) => {
        target.current = { x: event.clientX, y: event.clientY };
      }}
    >
      {FREELANCE_PROJECTS.map((project, index) => (
        <Link
          key={project.slug}
          href={`/freelance/${project.slug}`}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          className="group border-line relative flex items-center justify-between gap-6 border-b py-7 first:border-t md:py-9"
        >
          <div className="flex min-w-0 items-baseline gap-4 md:gap-8">
            <span className="text-ink-4 shrink-0 font-mono text-[0.78rem] tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h2
                className="font-display text-foreground/95 truncate text-[clamp(1.6rem,3.4vw,2.3rem)] font-[720] tracking-[-0.03em] transition-colors duration-200"
                style={hovered === index ? { color: TONE_ACCENT[project.tone] } : undefined}
              >
                {project.name}
              </h2>
              <p className="text-ink-2 mt-1.5 hidden max-w-xl text-[0.96rem] leading-[1.5] text-pretty sm:block">
                {project.tagline}
              </p>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="text-ink-4 size-5 shrink-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-6"
            style={hovered === index ? { color: TONE_ACCENT[project.tone] } : undefined}
          >
            {ARROW_ICON}
          </span>
        </Link>
      ))}

      {previewReady && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 h-40 w-64 overflow-hidden rounded-[1rem] border-2 shadow-[0_0_1px_0_oklch(0_0_0_/_0.18),0_24px_44px_-20px_oklch(0_0_0_/_0.35)] transition-[opacity,border-color] duration-200"
          style={{
            opacity: hovered !== null ? 1 : 0,
            borderColor: hovered !== null ? TONE_ACCENT[FREELANCE_PROJECTS[hovered].tone] : "transparent",
            backgroundColor: hovered !== null ? TONE_ACCENT[FREELANCE_PROJECTS[hovered].tone] : undefined,
          }}
        >
          {hovered !== null && (
            <Image
              src={FREELANCE_PROJECTS[hovered].previewImage ?? FREELANCE_PROJECTS[hovered].image}
              alt=""
              fill
              className="object-cover"
              sizes="256px"
            />
          )}
        </div>
      )}
    </div>
  );
}
