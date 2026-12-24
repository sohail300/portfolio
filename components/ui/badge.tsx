import type { AnchorHTMLAttributes, ReactNode } from "react";

type BadgeVariant = "default" | "label" | "glass";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    "border-line bg-foreground text-background mt-1 inline-flex w-fit items-center gap-2 rounded-full border px-5 py-3 text-[0.9rem] font-bold tracking-[-0.01em] transition-colors hover:opacity-90",
  label:
    "inline-flex items-center gap-2 border font-mono whitespace-nowrap transition-colors border-transparent bg-[oklch(1_0_0_/_0.92)] text-foreground tracking-[0.04em] h-[2.08rem] self-start rounded-full px-[0.92rem] py-0 text-[0.72rem] leading-none font-[520] shadow-[0_0_1px_0_oklch(0_0_0_/_0.35),0_4px_10px_0_oklch(0_0_0_/_0.05)] backdrop-blur-none",
  glass:
    "inline-flex items-center gap-2 rounded-full border font-mono whitespace-nowrap transition-colors text-ink-3 backdrop-blur-xl px-3 py-1.5 text-[0.6875rem] tracking-[0.04em] border-[color-mix(in_oklch,var(--mineral-accent)_22%,transparent)] bg-[oklch(1_0_0_/_0.44)] uppercase shadow-[0_1px_0_oklch(1_0_0_/_0.56)_inset]",
};

/** The "label" variant is also used lowercase (no `uppercase`) for a couple of URL-shaped badges in source — pass `uppercase={false}` for those. */
type BadgeProps = {
  variant?: BadgeVariant;
  uppercase?: boolean;
  className?: string;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export function Badge({
  variant = "default",
  uppercase = true,
  className,
  children,
  href,
  ...anchorProps
}: BadgeProps) {
  const classes = [
    VARIANT_CLASSES[variant],
    variant === "label" && uppercase ? "uppercase" : "",
    variant === "label" && href
      ? "hover:bg-white hover:underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring"
      : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a data-slot="badge" data-variant={variant === "default" ? undefined : variant} href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <span data-slot="badge" data-variant={variant === "default" ? undefined : variant} className={classes}>
      {children}
    </span>
  );
}
