import type { ReactNode } from "react";

export function SectionIntro({
  heading,
  as: Heading = "h2",
  marginClassName,
  right,
  rightMaxWidthClassName = "lg:max-w-[31rem]",
  rightOnlyOnDesktop = false,
  annotation,
}: {
  heading: string;
  /** The heading level to render — "h1" on pages where this is the main page heading (e.g. /freelance), "h2" (default) elsewhere. */
  as?: "h1" | "h2";
  /** The section-specific `mb-[clamp(...)]` spacing utility, passed in verbatim. */
  marginClassName: string;
  right?: ReactNode;
  /** The right column's `lg:max-w-[...]` utility — varies slightly per section in source. */
  rightMaxWidthClassName?: string;
  /** For a CTA (e.g. "View on LinkedIn") that's relocated to the end of the section below `lg` rather than shown here — skips the slot (and the gap it would otherwise reserve) below `lg` instead of just visually hiding its content. */
  rightOnlyOnDesktop?: boolean;
  annotation?: ReactNode;
}) {
  return (
    <div
      data-slot="section-intro"
      className={`relative flex flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:text-left ${marginClassName}`}
    >
      <div className="flex w-full max-w-[52rem] flex-col items-center lg:max-w-none lg:flex-1 lg:items-start">
        <Heading className="font-display font-[620] tracking-[-0.05em] text-balance max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[0.98] text-foreground/95">
          {heading}
        </Heading>
      </div>
      {right ? (
        <div
          className={`${rightOnlyOnDesktop ? "hidden lg:flex" : "flex"} w-full max-w-[105ch] flex-col items-center gap-4 text-center lg:flex-none lg:items-end lg:text-right ${rightMaxWidthClassName}`}
        >
          {right}
        </div>
      ) : null}
      {annotation}
    </div>
  );
}

/** The recurring hand-written "fig. NN" margin note (desktop only). */
export function Annotation({
  children,
  positionClassName,
}: {
  children: ReactNode;
  positionClassName: string;
}) {
  return (
    <div
      className={`font-hand absolute hidden max-w-[13.75rem] text-[1.18rem] leading-[1.18] font-medium tracking-[0.005em] min-[761px]:block text-portfolio-green-ink pointer-events-none z-10 text-left ${positionClassName}`}
    >
      <span className="mb-1.5 block h-px w-11 rounded-full bg-current opacity-50" />
      {children}
    </div>
  );
}
