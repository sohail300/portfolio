import type { ReactNode } from "react";

/** Plain glass card — used standalone for the Skills category cards. */
export function SurfaceCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-slot="surface-card"
      className={[
        "border-line relative flex h-full flex-col gap-4 rounded-[1.85rem] border bg-[oklch(1_0_0_/_0.78)] p-6 backdrop-blur-lg shadow-[0_0_1px_0_oklch(0_0_0_/_0.15),0_18px_34px_-24px_oklch(0_0_0_/_0.18)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
