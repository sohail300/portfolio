const ARROW_PATH = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-3.5"
  >
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

/** The icon-only "VIEW" pill that expands to reveal its label on hover/focus (see `.badge-link` in globals.css). */
export function BadgeLink({
  href,
  label,
  ariaLabel,
  icon = ARROW_PATH,
}: {
  href: string;
  label: string;
  ariaLabel: string;
  icon?: React.ReactNode;
}) {
  return (
    <a
      data-has-label="true"
      data-icon-position="right"
      target="_blank"
      rel="noreferrer noopener"
      aria-label={ariaLabel}
      href={href}
      data-slot="badge"
      data-variant="label"
      data-size="icon"
      className="inline-flex items-center gap-2 border font-mono whitespace-nowrap transition-colors border-transparent bg-[oklch(1_0_0_/_0.92)] text-foreground size-8 justify-center tracking-normal [&_svg:not([class*='size-'])]:size-3.5 badge-link h-[2.08rem] self-start rounded-full text-[0.72rem] leading-none font-[520] shadow-[0_0_1px_0_oklch(0_0_0_/_0.35),0_4px_10px_0_oklch(0_0_0_/_0.05)] backdrop-blur-none min-w-[2.08rem] p-0"
      style={{ "--badge-link-collapsed-width": "2.08rem" } as React.CSSProperties}
    >
      <span className="badge-link__label-track">
        <span className="badge-link__label-x">
          <span className="badge-link__label-y">{label}</span>
        </span>
      </span>
      <span aria-hidden="true" className="badge-link__icon-stack">
        <span className="badge-link__icon badge-link__icon--out">{icon}</span>
        <span className="badge-link__icon badge-link__icon--in">{icon}</span>
      </span>
    </a>
  );
}
