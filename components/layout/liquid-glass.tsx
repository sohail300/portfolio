import type { CSSProperties, ReactNode } from "react";
import { GrainFilter, LIQUID_GLASS_FILTER_ID } from "./grain-filter";

const borderLayerStyle: CSSProperties = {
  backgroundColor:
    "color-mix(in oklab, var(--paper-glass-softer, oklch(0.996 0.005 92 / 0.9)) 10%, transparent)",
  borderColor:
    "color-mix(in oklab, var(--background, oklch(1 0 0)) 89.99999999999999%, transparent)",
  boxShadow:
    "0 0em 0em 0em color-mix(in oklab, var(--ink-4, oklch(0.74 0.016 242)) 0%, transparent), 0 0em 0em 0em color-mix(in oklab, var(--ink-4, oklch(0.74 0.016 242)) 0%, transparent), inset 0 1px 0 color-mix(in oklab, var(--background, oklch(1 0 0)) 170.00000000000003%, transparent), inset 0 -1px 0 color-mix(in oklab, var(--ink-4, oklch(0.74 0.016 242)) 0%, transparent)",
  backdropFilter: `blur(1px) url(#${LIQUID_GLASS_FILTER_ID}) saturate(150%)`,
  WebkitBackdropFilter: "blur(1px) saturate(150%)",
};

const sheenLayerOneStyle: CSSProperties = {
  background:
    "radial-gradient(135% 130% at 8% 0%, color-mix(in oklab, var(--background, oklch(1 0 0)) 100%, transparent) 0%, transparent 48%), radial-gradient(120% 100% at 50% 100%, color-mix(in oklab, var(--ink-4, oklch(0.74 0.016 242)) 0%, transparent) 0%, transparent 58%), linear-gradient(135deg, color-mix(in oklab, var(--paper-glass-softer, oklch(0.996 0.005 92 / 0.9)) 18%, transparent), color-mix(in oklab, var(--background, oklch(1 0 0)) 50%, transparent) 42%, color-mix(in oklab, var(--ink-4, oklch(0.74 0.016 242)) 0%, transparent) 100%)",
};

const sheenLayerTwoStyle: CSSProperties = {
  background:
    "radial-gradient(140% 120% at 14% 10%, color-mix(in oklab, var(--background, oklch(1 0 0)) 200%, transparent) 0%, transparent 44%), radial-gradient(86% 64% at 84% 20%, color-mix(in oklab, var(--background, oklch(1 0 0)) 60%, transparent) 0%, transparent 46%), linear-gradient(180deg, color-mix(in oklab, var(--background, oklch(1 0 0)) 89.99999999999999%, transparent) 0%, transparent 36%, color-mix(in oklab, var(--ink-4, oklch(0.74 0.016 242)) 0%, transparent) 100%)",
};

export function LiquidGlass({ children }: { children: ReactNode }) {
  return (
    <nav
      data-slot="liquid-glass"
      className="relative isolate grid min-w-0 overflow-hidden [grid-template-areas:'stack'] w-full rounded-full"
    >
      <GrainFilter />
      <span
        aria-hidden="true"
        className="pointer-events-none col-start-1 row-start-1 rounded-[inherit] border"
        style={borderLayerStyle}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none col-start-1 row-start-1 rounded-[inherit]"
        style={sheenLayerOneStyle}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none col-start-1 row-start-1 rounded-[inherit]"
        style={sheenLayerTwoStyle}
      />
      <div className="relative z-10 col-start-1 row-start-1 rounded-[inherit] flex w-full items-center justify-between gap-1.5 px-2.5 py-2.5 max-[760px]:gap-1 max-[760px]:px-2.5 max-[760px]:py-2.5 md:gap-2 md:px-3.5">
        {children}
      </div>
    </nav>
  );
}
