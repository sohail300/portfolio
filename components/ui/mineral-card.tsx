import type { CSSProperties } from "react";
import Link from "next/link";
import { Badge } from "./badge";

export type MineralTone = "sage" | "sky" | "lilac" | "peach";

const TONE_VARS: Record<MineralTone, CSSProperties> = {
  sage: {
    "--mineral-base": "oklch(0.963 0.027 151)",
    "--mineral-accent": "oklch(0.7 0.08 151)",
    "--mineral-fiber": "oklch(0.43 0.045 151 / 0.07)",
    "--mineral-shadow": "oklch(0.52 0.055 151 / 0.18)",
  } as CSSProperties,
  sky: {
    "--mineral-base": "oklch(0.96 0.026 232)",
    "--mineral-accent": "oklch(0.69 0.075 232)",
    "--mineral-fiber": "oklch(0.42 0.045 232 / 0.07)",
    "--mineral-shadow": "oklch(0.5 0.055 232 / 0.18)",
  } as CSSProperties,
  lilac: {
    "--mineral-base": "oklch(0.963 0.026 294)",
    "--mineral-accent": "oklch(0.7 0.075 294)",
    "--mineral-fiber": "oklch(0.43 0.045 294 / 0.07)",
    "--mineral-shadow": "oklch(0.51 0.055 294 / 0.18)",
  } as CSSProperties,
  peach: {
    "--mineral-base": "oklch(0.968 0.031 66)",
    "--mineral-accent": "oklch(0.75 0.09 58)",
    "--mineral-fiber": "oklch(0.48 0.05 58 / 0.07)",
    "--mineral-shadow": "oklch(0.56 0.06 58 / 0.18)",
  } as CSSProperties,
};

const NOISE_DATA_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

function toneVarsFromColor(color: string): CSSProperties {
  return {
    "--mineral-base": `color-mix(in oklch, ${color} 14%, white)`,
    "--mineral-accent": `color-mix(in oklch, ${color} 70%, white)`,
    "--mineral-fiber": `color-mix(in oklch, color-mix(in oklch, ${color} 58%, black) 8%, transparent)`,
    "--mineral-shadow": `color-mix(in oklch, color-mix(in oklch, ${color} 48%, black) 20%, transparent)`,
  } as CSSProperties;
}

export function MineralCard({
  tone,
  color,
  period,
  place,
  name,
  role,
  points,
  href,
  linkLabel = "View details",
}: {
  tone?: MineralTone;
  color?: string;
  period?: string;
  place?: string;
  name: string;
  role?: string;
  points: string[];
  /** Makes the whole card a link to this route, with a visible `linkLabel` call to action at the bottom. */
  href?: string;
  linkLabel?: string;
}) {
  const toneStyle = color ? toneVarsFromColor(color) : TONE_VARS[tone ?? "sage"];
  return (
    <div
      data-slot="mineral-card"
      data-tone={tone ?? color}
      className="group/mineral-card relative isolate h-full overflow-hidden rounded-[1.5rem] border border-[color-mix(in_oklch,var(--mineral-accent)_20%,transparent)] bg-[var(--mineral-base)] shadow-[0_1px_0_oklch(1_0_0_/_0.72)_inset,0_0_1px_oklch(0_0_0_/_0.12),0_18px_38px_-28px_var(--mineral-shadow)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_1px_0_oklch(1_0_0_/_0.78)_inset,0_0_1px_oklch(0_0_0_/_0.14),0_24px_44px_-27px_var(--mineral-shadow)] motion-reduce:translate-y-0 motion-reduce:transition-none min-h-[14rem] xl:min-h-[18.5rem]"
      style={toneStyle}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transform-gpu bg-[var(--mineral-base)] transition-[filter,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mineral-card:scale-[1.015] group-hover/mineral-card:brightness-[1.025] group-hover/mineral-card:contrast-[1.015] group-hover/mineral-card:saturate-[1.16] motion-reduce:scale-100 motion-reduce:transition-none"
        style={{
          backgroundImage:
            "linear-gradient(142deg, oklch(1 0 0 / 0.56) 0%, transparent 42%), linear-gradient(112deg, transparent 12%, color-mix(in oklch, var(--mineral-accent) 10%, transparent) 48%, transparent 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.045] mix-blend-multiply transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mineral-card:opacity-[0.065] motion-reduce:transition-none"
        style={{ backgroundImage: NOISE_DATA_URI }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mineral-card:opacity-40 motion-reduce:transition-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(112deg, transparent 0 17px, var(--mineral-fiber) 17.5px 18px, transparent 18.5px 41px), repeating-linear-gradient(4deg, transparent 0 31px, var(--mineral-fiber) 31.5px 32px, transparent 32.5px 67px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] z-0 rounded-[calc(1.5rem-1px)] border border-[oklch(1_0_0_/_0.42)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[5%] left-[5%] z-0 h-px origin-center translate-x-[-14%] opacity-60 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mineral-card:translate-x-[14%] group-hover/mineral-card:opacity-95 motion-reduce:transition-none motion-reduce:group-hover/mineral-card:translate-x-[-14%]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, transparent, color-mix(in oklch, var(--mineral-accent) 44%, white) 20%, white 48%, color-mix(in oklch, var(--mineral-accent) 58%, white) 76%, transparent)",
        }}
      />
      <div className="relative z-10 h-full p-4 sm:p-5 2xl:p-6">
        <div className="flex h-full flex-col gap-7 2xl:gap-8">
          <div className="flex flex-wrap items-start gap-2">
            {period ? <Badge variant="glass">{period}</Badge> : null}
            {place ? <Badge variant="glass">{place}</Badge> : null}
          </div>
          <div className="min-w-0 flex-1">
            <div aria-hidden="true" className="mb-4 h-px w-10 bg-[color-mix(in_oklch,var(--mineral-accent)_68%,transparent)]" />
            <h3 className="font-display text-foreground/95 text-[clamp(1.3rem,1.55vw,1.6rem)] leading-[1.08] font-[720] tracking-normal">
              {name}
            </h3>
            {role ? <p className="text-ink-2/70 mt-1.5 text-[0.8rem] lowercase">{role}</p> : null}
            <ul className="mt-3 flex max-w-150 flex-col gap-1.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="text-pretty text-ink-2/80 relative pl-3.5 text-[0.875rem] leading-[1.58] lowercase before:absolute before:left-0 before:top-[0.72em] before:size-1 before:-translate-y-1/2 before:rounded-full before:bg-[var(--mineral-accent)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
          {/* The ::after stretches the link's hit area over the whole card (its nearest positioned
              ancestor is the full-size content wrapper), so there's one link, not a nested pair. */}
          {href ? (
            <Link
              href={href}
              aria-label={`${linkLabel}: ${name}`}
              className="text-foreground/90 inline-flex items-center gap-1.5 self-end text-[0.9rem] font-[620] outline-none after:absolute after:inset-0 after:rounded-[1.5rem] focus-visible:after:ring-3 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            >
              <span className="underline decoration-[var(--mineral-accent)] decoration-2 underline-offset-4">{linkLabel}</span>
              <span
                aria-hidden="true"
                className="transition-[translate] duration-300 group-hover/mineral-card:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
