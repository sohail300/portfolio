import type { ReactNode } from "react";

const GRAIN_DATA_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** The page's outer background system: soft radial wash, dotted grid (ellipse-masked), and a grain overlay. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div
      data-slot="page-shell"
      className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_12%,oklch(0.942_0.06_72_/_0.9),transparent_34%),radial-gradient(circle_at_88%_18%,oklch(0.932_0.055_108_/_0.76),transparent_38%),linear-gradient(180deg,oklch(0.997_0.026_82),var(--background)_40%,oklch(0.94_0.026_98))]"
    >
      <div
        id="grid"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_1px_1px,var(--dot-grid)_1px,transparent_0)] bg-[length:32px_32px]"
        style={{
          maskImage: "radial-gradient(ellipse 84% 68% at 50% 28%, oklch(0 0 0) 48%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 84% 68% at 50% 28%, oklch(0 0 0) 48%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-45 mix-blend-multiply"
        style={{ backgroundImage: GRAIN_DATA_URI }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
