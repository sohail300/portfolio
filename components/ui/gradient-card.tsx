"use client";

import { useId, type CSSProperties, type ReactNode } from "react";

export type GradientCardVariant = "pink" | "green" | "typescript" | "amethyst" | "gray" | "orange" | "red" | "rose" | "gold" | "emerald";

// NOTE: Tailwind's class scanner needs each arbitrary-value utility to appear as a complete,
// literal token in source — it cannot pick up `shadow-[${shadow}]` built from a runtime
// variable. So each variant's full outer class (including its `shadow-[...]` utility) is
// stored as one literal string here, never composed at runtime.
const VARIANT_STYLES: Record<GradientCardVariant, { outerClass: string; gradient: string }> = {
  pink: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.49_0.15_322_/_0.26),0_42px_78px_-34px_oklch(0.5_0.15_322_/_0.4)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 30% 40%, oklch(0.72 0.13 340) 0%, transparent 55%), radial-gradient(circle at 70% 60%, oklch(0.65 0.16 20) 0%, transparent 55%), radial-gradient(circle at 50% 100%, oklch(0.55 0.14 290) 0%, transparent 60%), oklch(0.58 0.15 310)",
  },
  green: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.47_0.12_145_/_0.22),0_42px_78px_-34px_oklch(0.48_0.12_145_/_0.34)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 20% 30%, oklch(0.72 0.12 135) 0%, transparent 55%), radial-gradient(circle at 80% 70%, oklch(0.62 0.13 95) 0%, transparent 55%), radial-gradient(circle at 50% 100%, oklch(0.5 0.1 160) 0%, transparent 60%), oklch(0.6 0.12 140)",
  },
  typescript: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.46_0.115_253_/_0.3),0_42px_78px_-34px_oklch(0.38_0.087_254_/_0.46)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 20% 24%, oklch(0.76 0.095 239) 0%, transparent 48%), radial-gradient(circle at 78% 26%, oklch(0.64 0.14 253.3) 0%, transparent 54%), radial-gradient(circle at 56% 100%, oklch(0.38 0.087 254.3) 0%, transparent 62%), oklch(0.5671 0.1399 253.3)",
  },
  amethyst: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.52_0.14_286_/_0.28),0_42px_78px_-34px_oklch(0.5_0.13_314_/_0.42)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 18% 24%, oklch(0.75 0.11 318) 0%, transparent 48%), radial-gradient(circle at 82% 28%, oklch(0.62 0.17 282) 0%, transparent 55%), radial-gradient(circle at 52% 104%, oklch(0.6 0.14 346) 0%, transparent 60%), oklch(0.52 0.13 304)",
  },
  gray: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.4_0.012_260_/_0.26),0_42px_78px_-34px_oklch(0.35_0.012_260_/_0.4)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 25% 28%, oklch(0.66 0.016 260) 0%, transparent 52%), radial-gradient(circle at 76% 66%, oklch(0.52 0.014 260) 0%, transparent 55%), radial-gradient(circle at 50% 102%, oklch(0.38 0.012 260) 0%, transparent 60%), oklch(0.46 0.013 260)",
  },
  orange: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.55_0.15_55_/_0.28),0_42px_78px_-34px_oklch(0.5_0.15_45_/_0.42)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 22% 26%, oklch(0.78 0.13 70) 0%, transparent 50%), radial-gradient(circle at 78% 30%, oklch(0.68 0.17 45) 0%, transparent 55%), radial-gradient(circle at 52% 102%, oklch(0.55 0.16 30) 0%, transparent 60%), oklch(0.62 0.16 48)",
  },
  red: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.5_0.14_25_/_0.28),0_42px_78px_-34px_oklch(0.45_0.14_25_/_0.42)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 20% 24%, oklch(0.66 0.13 22) 0%, transparent 50%), radial-gradient(circle at 78% 28%, oklch(0.62 0.15 28) 0%, transparent 55%), radial-gradient(circle at 54% 102%, oklch(0.42 0.12 22) 0%, transparent 62%), oklch(0.57 0.15 25)",
  },
  rose: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.52_0.15_355_/_0.28),0_42px_78px_-34px_oklch(0.47_0.15_355_/_0.42)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 20% 24%, oklch(0.68 0.14 353) 0%, transparent 50%), radial-gradient(circle at 78% 28%, oklch(0.65 0.16 350) 0%, transparent 55%), radial-gradient(circle at 54% 102%, oklch(0.44 0.15 2) 0%, transparent 62%), oklch(0.6 0.16 355)",
  },
  emerald: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.45_0.1_163_/_0.28),0_42px_78px_-34px_oklch(0.4_0.09_163_/_0.42)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 20% 24%, oklch(0.6 0.11 166) 0%, transparent 50%), radial-gradient(circle at 78% 28%, oklch(0.52 0.11 160) 0%, transparent 55%), radial-gradient(circle at 54% 102%, oklch(0.34 0.07 168) 0%, transparent 62%), oklch(0.46 0.1 163)",
  },
  gold: {
    outerClass:
      "relative h-full w-full border border-line bg-paper-alt shadow-[0_0_1px_0_oklch(0_0_0_/_0.16),0_18px_34px_-24px_oklch(0_0_0_/_0.19),0_24px_44px_-24px_oklch(0.75_0.15_85_/_0.3),0_42px_78px_-34px_oklch(0.7_0.15_82_/_0.45)] rounded-[2rem] border-none",
    gradient:
      "radial-gradient(circle at 20% 24%, oklch(0.86 0.155 91) 0%, transparent 52%), radial-gradient(circle at 80% 30%, oklch(0.82 0.17 86) 0%, transparent 55%), radial-gradient(circle at 56% 104%, oklch(0.74 0.165 72) 0%, transparent 60%), oklch(0.8 0.168 84)",
  },
};

/**
 * The per-card wavy-line SVG overlay. The filter chain references an `in="grain"` /
 * `in2="grain"` result that no primitive in this filter actually defines — that's a
 * pre-existing quirk in the source page (verified: no feTurbulence produces "grain"
 * anywhere in this filter), reproduced verbatim rather than "fixed".
 */
function SingleWaveBlur() {
  const filterId = useId();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 opacity-55">
      <svg
        aria-hidden="true"
        viewBox="0 0 240 120"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-white"
      >
        <defs>
          <filter id={filterId} x="-24%" y="-24%" width="148%" height="148%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="9.4" result="blurredWave" />
            <feDisplacementMap in="blurredWave" in2="grain" scale={10} xChannelSelector="R" yChannelSelector="G" result="warpedWave" />
            <feColorMatrix in="grain" type="saturate" values="0" result="monoGrain" />
            <feComposite in="monoGrain" in2="warpedWave" operator="in" result="waveGrain" />
            <feBlend in="warpedWave" in2="waveGrain" mode="soft-light" />
          </filter>
        </defs>
        <path
          d="M-24 102 C 18 88 52 122 98 90 S 176 28 264 8"
          fill="none"
          stroke="currentColor"
          strokeWidth={26}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={1}
          vectorEffect="non-scaling-stroke"
          filter={`url(#${filterId})`}
        />
      </svg>
    </div>
  );
}

const FULL_OVERLAY_SHEEN_STYLE: CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 14% 18%, oklch(1 0 0 / 0.22), transparent 28%), linear-gradient(135deg, oklch(1 0 0 / 0.18), oklch(1 0 0 / 0.05) 42%, oklch(0.99 0.008 92 / 0.12) 100%)",
};

type GradientCardProps = {
  variant: GradientCardVariant;
  children: ReactNode;
  className?: string;
};

export function GradientCard({ variant, children, className }: GradientCardProps) {
  const { outerClass, gradient } = VARIANT_STYLES[variant];

  return (
    <div data-slot="gradient-card" data-variant={variant} className={[outerClass, className].filter(Boolean).join(" ")}>
      <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
        <div
          aria-hidden="true"
          className="gradient-card-surface pointer-events-none absolute inset-[-18%] z-0"
          style={{ background: gradient }}
        />
        <SingleWaveBlur />
        <div data-slot="card-overlay" className="isolate overflow-hidden rounded-[inherit] relative z-20 h-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 border border-[oklch(1_0_0_/_0.08)] bg-[oklch(1_0_0_/_0.08)] shadow-[inset_0_1px_0_oklch(1_0_0_/_0.28),inset_0_-1px_0_oklch(1_0_0_/_0.06)] hover:backdrop-saturate-[126%]"
            style={FULL_OVERLAY_SHEEN_STYLE}
          />
          {children}
        </div>
      </div>
    </div>
  );
}
